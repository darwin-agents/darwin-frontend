// www.darwinagents.com → darwinagents.com (301, https), keeping path and query.
export default {
  fetch(request) {
    const url = new URL(request.url)
    url.protocol = 'https:'
    url.hostname = 'darwinagents.com'
    return Response.redirect(url.toString(), 301)
  },
}
