import React from 'react';

const ReviewItem = ({ review, onEdit, onDelete }) => {
    return (
        <div className="review-item">
            <h3>{review.title}</h3>
            <p>{review.description}</p>
            <p>Rating: {review.rating} / 5</p>
            <div className="review-item-actions">
                <button onClick={() => onEdit(review)} className="btn-edit">
                    Edit
                </button>
                <button onClick={() => onDelete(review.id)} className="btn-delete">
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ReviewItem;