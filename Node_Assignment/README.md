# CRM API

1. **Check the server.** Send `GET http://localhost:5000/health`. Expect `200 OK`. Use `http://localhost:5000` as the base URL for the remaining requests.

2. **Register a counselor.** Send `POST /api/auth/register` with Karan's name, a unique email and a password of at least six characters. No token is required. Expect `201 Created`.

3. **Log in.** Send `POST /api/auth/login` with Karan's email and password. Expect `200 OK`. Save the returned token. For protected requests, use the header `Authorization: Bearer <token>`.

4. **Check the profile.** Send `GET /api/auth/me` with Karan's token. Confirm his name and email, then save his counselor ID.

5. **Submit an enquiry.** Send `POST /api/enquiries` without a token. Include the student's `name`, `email` and `courseInterest`. The fields `phone`, `message` and `sharedBy` are optional. Expect `201 Created`. Save the returned `enquiry._id` and use it in place of `:id` below.

6. **Find the unclaimed enquiry.** Send `GET /api/enquiries/public` or `GET /api/enquiries/unclaimed` with Karan's token. Both return the same list. Find the enquiry by ID and check that `claimedBy` is `null`.

7. **Claim the enquiry.** Send `PATCH /api/enquiries/:id/claim` with Karan's token and an empty body. You can also use `POST /api/enquiries/:id/claim`. Use either method once. Expect `200 OK` and check that `claimedBy` matches Karan's counselor ID.

8. **Verify ownership.** Send `GET /api/enquiries/mine` with Karan's token. The enquiry should appear in his list and disappear from `GET /api/enquiries/public`. Send `GET /api/enquiries/:id` to confirm Karan can still read it.

9. **Check privacy with another counselor.** Repeat steps 2 and 3 for Priya using a different email. Use Priya's token and the same enquiry ID from step 5.
   - Send `GET /api/enquiries/public` and `GET /api/enquiries/mine`. The enquiry should be absent from both lists.
   - Send `GET /api/enquiries/:id`. Expect `403 Forbidden`.
   - Send `PATCH /api/enquiries/:id/claim`. Expect `409 Conflict`.

10. **Check access without a token.** Send `GET /api/enquiries/mine` without the authorization header. Expect `401 Unauthorized`.
