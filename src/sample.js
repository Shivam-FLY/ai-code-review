function createUser(user) {
  if (!user.name) {
    console.log("Name missing");
  }

  // no validation
  return {
    id: Math.random(),
    ...user
  };
}

module.exports = createUser;
