export function LessonContent({
  description,
  content,
  hasMedia = false,
}: {
  description: string | null;
  content: string | null;
  hasMedia?: boolean;
}) {
  const hasDescription = Boolean(description?.trim());
  const hasContent = Boolean(content?.trim());

  if (!hasDescription && !hasContent && hasMedia) {
    return null;
  }

  return (
    <div className="lms-lesson-copy">
      {hasDescription ? (
        <p className="lms-lesson-description">{description}</p>
      ) : null}
      {hasContent ? (
        <p className="lms-lesson-body">{content}</p>
      ) : null}
      {!hasDescription && !hasContent ? (
        <p className="lms-lesson-placeholder">
          Lesson content will be added soon.
        </p>
      ) : null}
    </div>
  );
}
