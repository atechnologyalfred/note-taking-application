import { User,  NotebookPen, UserRoundCheck, MessageSquareText, UserX  } from "lucide-react"
export const data = {
    user: [

        {
            "label": "User",
            "path": "",
            "icon": User
        },
        {
            "label": "Create note",
            "path": "create-note",
            "icon": NotebookPen
        },
        {
            "label": "Profile",
            "path": "profile",
            "icon": UserRoundCheck
        },
        {
            "label": "Message admin",
            "path": "message-admin",
            "icon": MessageSquareText
        },
        {
            "label": "Close Account",
            "path": "close-account",
            "icon": UserX
        },

    ],

    admin: [

        {
            "label": "Admin",
            "path": "admin/dashboard",
            "icon": User
        },
        {
            "label": "Users ",
            "path": "admin/users",
            "icon": User
        },
        {
            "label": "View messages",
            "path": "admin/view-messages",
            "icon": MessageSquareText
        },
        {
            "label": "Message user",
            "path": "admin/message-user",
            "icon": MessageSquareText
        },
        


    ]

}