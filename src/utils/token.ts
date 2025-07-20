const getUserAccessToken = (req: any): string | null => {
  const authHeader: string = req.headers.authorization;
  if (authHeader) {
    const [bearer, token] = authHeader.split(" ");
    if (bearer === "Bearer" && token) {
      return token;
    }
  }

  return null;
};

export { getUserAccessToken };
