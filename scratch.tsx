{
    "data": {
      "session": {
        "access_token": "<ACCESS_TOKEN>",
        "token_type": "bearer",
        "expires_in": 3600,
        "expires_at": 1700000000,
        "refresh_token": "<REFRESH_TOKEN>",
        "user": {
          "id": "11111111-1111-1111-1111-111111111111",
          "aud": "authenticated",
          "role": "authenticated",
          "email": "example@email.com",
          "email_confirmed_at": "2024-01-01T00:00:00Z",
          "phone": "",
          "last_sign_in_at": "2024-01-01T00:00:00Z",
          "app_metadata": {
            "provider": "email",
            "providers": [
              "email"
            ]
          },
          "user_metadata": {
            "email": "example@email.com",
            "email_verified": false,
            "phone_verified": false,
            "sub": "11111111-1111-1111-1111-111111111111"
          },
          "identities": [
            {
              "identity_id": "22222222-2222-2222-2222-222222222222",
              "id": "11111111-1111-1111-1111-111111111111",
              "user_id": "11111111-1111-1111-1111-111111111111",
              "identity_data": {
                "email": "example@email.com",
                "email_verified": false,
                "phone_verified": false,
                "sub": "11111111-1111-1111-1111-111111111111"
              },
              "provider": "email",
              "last_sign_in_at": "2024-01-01T00:00:00Z",
              "created_at": "2024-01-01T00:00:00Z",
              "updated_at": "2024-01-01T00:00:00Z",
              "email": "example@email.com"
            }
          ],
          "created_at": "2024-01-01T00:00:00Z",
          "updated_at": "2024-01-01T00:00:00Z",
          "is_anonymous": false
        }
      }
    },
    "error": null
  }





  // Using AsyncStream
for await (event, session) in await supabase.auth.authStateChanges {
    print(event, session)
  }
  
  // Using Closure
  let subscription = await supabase.auth.onAuthStateChange { event, session in
    print(event, session)
  }
  
  // call remove() to remove subscription
  subscription.remove()