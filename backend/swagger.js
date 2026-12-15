const openapiSpecification = {
    openapi: '3.0.3',
    info: {
        title: 'Note Taking App API',
        version: '1.0.0',
        description: 'API documentation for authentication, notes, and user/admin messaging.'
    },
    servers: [
        {
            url: '/',
            description: 'Current server'
        }
    ],
    tags: [
        { name: 'Authentication' },
        { name: 'Notes' },
        { name: 'User messages' },
        { name: 'Admin messages' }
    ],
    paths: {
        '/api/v1/auth/register': {
            post: {
                tags: ['Authentication'],
                summary: 'Register a user',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/RegisterRequest' }
                        }
                    }
                },
                responses: {
                    201: { description: 'User registered successfully.' },
                    409: { description: 'An account with this email already exists.' },
                    500: { description: 'Unexpected server error.' }
                }
            }
        },
        '/api/v1/auth/login': {
            post: {
                tags: ['Authentication'],
                summary: 'Log in and receive a JWT',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/LoginRequest' }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Login successful. Use the returned token as a bearer token.',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/LoginResponse' }
                            }
                        }
                    },
                    403: { description: 'Incorrect password.' },
                    404: { description: 'User not found.' },
                    500: { description: 'Unexpected server error.' }
                }
            }
        },
        '/api/v1/create-note': {
            post: {
                tags: ['Notes'],
                summary: 'Create a note',
                description: 'Requires a user account. An optional image can be uploaded with the note.',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'multipart/form-data': {
                            schema: { $ref: '#/components/schemas/CreateNoteRequest' }
                        }
                    }
                },
                responses: {
                    201: { description: 'Note created successfully.' },
                    400: { description: 'Title or content is missing.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    409: { description: 'A note with this title already exists.' }
                }
            }
        },
        '/api/v1/my-notes': {
            get: {
                tags: ['Notes'],
                summary: "List the current user's notes",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'Notes returned successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    404: { description: 'The user has no notes.' }
                }
            }
        },
        '/api/v1/my-note/{id}': {
            get: {
                tags: ['Notes'],
                summary: "Get one of the current user's notes",
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                responses: {
                    200: { description: 'Note returned successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    404: { description: 'Note not found.' }
                }
            }
        },
        '/api/v1/update-note/{id}': {
            put: {
                tags: ['Notes'],
                summary: "Update one of the current user's notes",
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UpdateNoteRequest' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Note updated successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    404: { description: 'Note not found.' }
                }
            }
        },
        '/api/v1/delete-note/{id}': {
            delete: {
                tags: ['Notes'],
                summary: "Delete one of the current user's notes",
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                responses: {
                    200: { description: 'Note deleted successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    404: { description: 'Note not found.' }
                }
            }
        },
        '/api/v1/user/send-message': {
            post: {
                tags: ['User messages'],
                summary: 'Send a message as the current user',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/MessageRequest' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Message sent successfully.' },
                    400: { description: 'Message content is missing.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' }
                }
            }
        },
        '/api/v1/user/view-message/{id}': {
            get: {
                tags: ['User messages'],
                summary: "View the current user's messages",
                description: 'The route currently requires an id path parameter, although messages are selected for the authenticated user.',
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                responses: {
                    200: { description: 'Messages returned successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the user role.' },
                    409: { description: 'No conversation exists yet.' }
                }
            }
        },
        '/api/v1/admin/conversations': {
            get: {
                tags: ['Admin messages'],
                summary: 'List conversations',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'Conversations returned successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the admin role.' }
                }
            }
        },
        '/api/v1/admin/conversation/{id}': {
            get: {
                tags: ['Admin messages'],
                summary: 'View messages in a conversation',
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                responses: {
                    200: { description: 'Conversation messages returned successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the admin role.' },
                    409: { description: 'Conversation or messages not found.' }
                }
            }
        },
        '/api/v1/admin/conversations/{id}/reply': {
            post: {
                tags: ['Admin messages'],
                summary: 'Reply to a conversation',
                security: [{ bearerAuth: [] }],
                parameters: [{ $ref: '#/components/parameters/Id' }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/MessageRequest' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Reply sent successfully.' },
                    401: { description: 'Missing or invalid bearer token.' },
                    403: { description: 'The account does not have the admin role.' },
                    409: { description: 'Conversation not found.' }
                }
            }
        }
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        },
        parameters: {
            Id: {
                name: 'id',
                in: 'path',
                required: true,
                description: 'MongoDB document ID.',
                schema: { type: 'string' }
            }
        },
        schemas: {
            RegisterRequest: {
                type: 'object',
                required: ['firstname', 'lastname', 'email', 'password'],
                properties: {
                    firstname: { type: 'string', example: 'Alex' },
                    lastname: { type: 'string', example: 'Example' },
                    email: { type: 'string', format: 'email', example: 'alex@example.com' },
                    password: { type: 'string', format: 'password', example: 'your-password' }
                }
            },
            LoginRequest: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email', example: 'alex@example.com' },
                    password: { type: 'string', format: 'password', example: 'your-password' }
                }
            },
            LoginResponse: {
                type: 'object',
                properties: {
                    token: { type: 'string', description: 'JWT bearer token.' },
                    user: { type: 'object', additionalProperties: true }
                }
            },
            CreateNoteRequest: {
                type: 'object',
                required: ['title', 'content'],
                properties: {
                    title: { type: 'string', example: 'Meeting notes' },
                    content: { type: 'string', example: 'Topics to discuss...' },
                    image: { type: 'string', format: 'binary', description: 'Optional image attachment.' }
                }
            },
            UpdateNoteRequest: {
                type: 'object',
                properties: {
                    title: { type: 'string' },
                    content: { type: 'string' }
                }
            },
            MessageRequest: {
                type: 'object',
                required: ['content'],
                properties: {
                    content: { type: 'string', example: 'Hello, I need help with my account.' }
                }
            }
        }
    }
};

export default openapiSpecification;
