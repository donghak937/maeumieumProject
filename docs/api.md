# API

## 상태 확인

`GET /health`

성공 응답:

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "api-server",
    "environment": "development"
  }
}
```

업무 API는 이후 단계에서 `/api/v1` 아래에 추가합니다.

