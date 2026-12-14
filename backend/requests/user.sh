

# LOGIN

curl -X POST http://localhost:5001/api/v1/auth/login \
-H "Content-Type: application/json" \
-d '{
    "email": "engineeralfreda.a@gmail.com",
    "password": "alfreda.a"
}' | jq

# REGISTER

# curl -X POST http://localhost:5001/api/v1/auth/register \
# -H "Content-Type: application/json" \
# -d '{
#     "firstname": "Charistma",
#     "lastname": "Mary",
#     "email": "charisma@gmail.com",
#     "password": "alfreda.a"
# }' | jq

