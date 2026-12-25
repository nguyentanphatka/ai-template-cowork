// Tải đồng thời cho một endpoint GET. Dùng: k6 run -e TARGET=http://localhost:3000/api/orders -e VUS=20 load.js
// Ngưỡng chỉ có khi truyền vào: -e P95=500 (ms) -e ERR=0.01. Không truyền thì chỉ đo, không chấm.
// Chỉ cho localhost. Staging của dự án: -e ALLOW_HOST=staging.example.com
import http from 'k6/http';
import { check } from 'k6';

const target = __ENV.TARGET || '';
const hosts = ['localhost', '127.0.0.1', __ENV.ALLOW_HOST]
  .filter(Boolean)
  .map((h) => h.replace(/\./g, '\\.'));

if (!new RegExp(`^https?://(${hosts.join('|')})(:\\d+)?([/?]|$)`).test(target)) {
  throw new Error(`Không được chạy tải vào "${target}". Chỉ chạy localhost hoặc ALLOW_HOST.`);
}

const vus = Number(__ENV.VUS);
if (!(vus > 0)) throw new Error('Thiếu VUS, số người dùng đồng thời lấy từ Tài liệu đã duyệt.');

const thresholds = {};
if (__ENV.P95) thresholds.http_req_duration = [`p(95)<=${__ENV.P95}`];
if (__ENV.ERR) thresholds.http_req_failed = [`rate<${__ENV.ERR}`];

export const options = {
  stages: [
    { duration: '10s', target: vus },
    { duration: '30s', target: vus },
    { duration: '5s', target: 0 },
  ],
  thresholds,
};

export default function () {
  check(http.get(target), { 'status 2xx': (r) => r.status >= 200 && r.status < 300 });
}
