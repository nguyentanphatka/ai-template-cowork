// Tải đồng thời cho một endpoint GET. Dùng: k6 run -e TARGET=http://localhost:3000/api/orders load.js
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

const vus = Number(__ENV.VUS || 20);

export const options = {
  stages: [
    { duration: '10s', target: vus },
    { duration: '30s', target: vus },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: [`p(95)<=${__ENV.P95 || 500}`],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  check(http.get(target), { 'status 2xx': (r) => r.status >= 200 && r.status < 300 });
}
