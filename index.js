export default {
  async fetch(request) {
    let url = new URL(request.url);
    let path = url.pathname.substring(1); // Extract path after domain

    if (path === "guide" || path === "guide/") {
      return new Response(null, {
        status: 302,
        headers: {
          "Location": "https://chatrbox-quick-user-guide.petitek.chatgpt.site/",
          "Cache-Control": "no-store"
        }
      });
    }

    const redirects = {
      "setup": "https://petitek.com?",
      "amazon": "https://www.petitek.com/?qr-test=amazon",
      "marketing": "https://petitek.com",
      "training": "https://petitek.com",
      "sz26": "https://petitek.com/superzoo",
      "shields": "https://petitek.com/learn?video=shields",
      "wifi": "https://petitek.com/learn?video=wifi-pretraining",
      "modes": "https://petitek.com/learn?video=operating&t=169",
      "chatrbox": "https://chatrboxpets.com/?utm_source=packaging&utm_medium=qr&utm_campaign=chatrbox"
    };

    if (redirects[path]) {
      return Response.redirect(redirects[path], 302, {
        headers: {
          "Cache-Control": "no-store"
        }
      });
    }

    const serialMatch = /^(CHTR?\d{5,})\/?$/i.exec(path);
    if (serialMatch || /^register\/?$/i.test(path)) {
      const destination = new URL("https://petitek.com/register");
      destination.search = url.search;
      if (serialMatch) {
        destination.searchParams.set("serial", serialMatch[1].toUpperCase());
      }
      return new Response(null, {
        status: 302,
        headers: {
          "Location": destination.toString(),
          "Cache-Control": "no-store"
        }
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};

