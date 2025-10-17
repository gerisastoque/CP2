import React from "react";
import type { CommentType } from "../types/CommentTypes";

interface CommentProps {
  comment: CommentType;
  onEdit?: (id: string) => void;
}

const BookCard: React.FC<CommentProps> = ({ comment, onEdit }) => {
  return (
    <div>
      <h2>{comment.name}</h2>
      <p> {comment.email}</p>
      <p>{comment.body}</p>

      <div>
        {onEdit && <button onClick={() => onEdit(comment.id)}>Edit</button>}
      </div>
    </div>
  );
};

export default BookCard;
