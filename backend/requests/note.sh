# curl -X POST http://localhost:5001/api/v1/create-note \
# -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTViZDI2YmFmN2I4NjZlYWQ4Y2RlYyIsImlhdCI6MTc5NzA3MDAzNywiZXhwIjoxNzk3MDcwNjM3fQ.JyUSEEwpBzUpJFm_-bnYYdUJpwWlx1TU7LvctTqjKkM" \
# -F "title=Creating note with curl" \
# -F "content=This will be a better approach" \
# -F "image=@/C:/Users/USER/OneDrive/Desktop/file.png" |jq