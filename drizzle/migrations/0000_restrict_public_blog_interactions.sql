DROP POLICY IF EXISTS "Anyone can read comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Anyone can post a comment" ON public.blog_comments;
DROP POLICY IF EXISTS "Anyone can read likes" ON public.blog_likes;

CREATE POLICY "Anyone can read comments on published posts"
  ON public.blog_comments
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.blog_posts AS posts
      WHERE posts.id = blog_comments.post_id
        AND posts.published = true
    )
  );

CREATE POLICY "Anyone can comment on published posts"
  ON public.blog_comments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.blog_posts AS posts
      WHERE posts.id = blog_comments.post_id
        AND posts.published = true
    )
  );

CREATE POLICY "Anyone can read likes on published posts"
  ON public.blog_likes
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.blog_posts AS posts
      WHERE posts.id = blog_likes.post_id
        AND posts.published = true
    )
  );

REVOKE SELECT ON TABLE public.blog_comments FROM PUBLIC, anon, authenticated;
REVOKE SELECT (author_email) ON TABLE public.blog_comments FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, post_id, author_name, content, created_at)
  ON TABLE public.blog_comments TO anon, authenticated;