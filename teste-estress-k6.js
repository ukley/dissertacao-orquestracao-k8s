import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '3m', target: 40 }, // Ramp-up até 40 VUs
    { duration: '6m', target: 40 }, // Mantém 40 VUs por 6 minutos
    { duration: '3m', target: 0 },  // Ramp-down
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500'], // Seu threshold original
  },
};

export default function () {
  // Altere o IP abaixo para o do seu Docker Manager e a porta mapeada no compose (ex: 80)
  const url = 'http://192.168.88.128:80/'; 

  const res = http.get(url);

  check(res, {
    'status é 200': (r) => r.status === 200,
  });

  sleep(1);
}
