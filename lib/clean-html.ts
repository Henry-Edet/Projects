export function cleanBloggerHtml(html: string) {
  return (
    html
      // remove inline styles and legacy color attributes
      .replace(/\sstyle="[^"]*"/gi, "")
      .replace(/\sstyle='[^']*'/gi, "")
      .replace(/\s(bgcolor|color|face|size)="[^"]*"/gi, "")
      // unwrap <font> tags, keeping their contents
      .replace(/<\/?font[^>]*>/gi, "")
      // Blogger's line-break spam between images
      .replace(/(<br\s*\/?>\s*){3,}/gi, "<br /><br />")
  );
}
