let user = { profile: { email: "test@mail.com" } };
console.log(user?.profile?.email);
console.log(user?.address ?? "No Address");
