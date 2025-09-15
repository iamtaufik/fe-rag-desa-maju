export const GET = async (req: Request) => {
    return Response.json({
        message: 'Hello, world!',
        method: req.method,
        url: req.url,
    });
}