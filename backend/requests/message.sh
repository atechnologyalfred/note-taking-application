# user post messages

# curl -X POST http://localhost:5001/api/v1/user/send-message \
# -H "Content-Type: application/json" \
# -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTViZDI2YmFmN2I4NjZlYWQ4Y2RlYyIsImlhdCI6MTc5NzExNjg4OSwiZXhwIjoxNzk3MTIwNDg5fQ.nRlqTFOiL5XADC7mJ5m9VTpLojPf1i7Df_ChGNtgE6U" \
# -d '{
#     "content" : "Please Charisma needs response" 
# }' | jq

# user view messages

# curl -X GET http://localhost:5001/api/v1/user/view-message/6b1c57e51e83c092e7947cfd \
# -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMWM1N2U1MWU4M2MwOTJlNzk0N2NmZCIsImlhdCI6MTc5NzA3NTc1OSwiZXhwIjoxNzk3MDc5MzU5fQ.7NKEhfsEHDQ9eIY-Nysrleso2u16XZVN-xk7xWoQhFA" | jq

# admin reply user

# curl -X POST http://localhost:5001/api/v1/admin/conversations/6b1d344adb6922e33c5115be/reply \
# -H "Content-Type: application/json" \
# -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTlhNTZhNTYxNzk5OTFlZjA5MTIyMiIsImlhdCI6MTc5NzA3NzM2NiwiZXhwIjoxNzk3MDgwOTY2fQ.6tPEIJ6Pes21-i97y3JacDpbWQxr9PdTGAC742U7mK4" \
# -d '{
#     "content": "Hello Charisma, I will consider your request, expect to see the feature soonest"
# }' | jq

# Admin view all messages with a user
# curl -X GET http://localhost:5001/api/v1/admin/conversation/6b1d344adb6922e33c5115be \
# -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTlhNTZhNTYxNzk5OTFlZjA5MTIyMiIsImlhdCI6MTc5NzExNzMyOCwiZXhwIjoxNzk3MTIwOTI4fQ.cDcp7bs82217nad3a56SbHTvdPm1SEd7ehGfTXCwnsc" | jq



# Admin view all conversations
curl -X GET http://localhost:5001/api/v1/admin/conversations \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTlhNTZhNTYxNzk5OTFlZjA5MTIyMiIsImlhdCI6MTc5NzIwOTM3NiwiZXhwIjoxNzk3MjEyOTc2fQ.AWm1a7a-1gvF0M_zPA_acgPM4C2jLGDf5B1OEhXhS1Y" | jq