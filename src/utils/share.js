// Share links for social buttons. `path` is the page's route, e.g. "/blog/first-blog-post".
export const getShareLinks = (path, title) => {
  const url = encodeURIComponent(`${window.location.origin}${path}`);
  const text = encodeURIComponent(title);

  return {
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  };
};
