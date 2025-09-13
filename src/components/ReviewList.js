import React from 'react';
import ReviewItem from './ReviewItem';

const ReviewList = ({ reviews, onEdit, onDelete }) => {
    return (
        <div className="review-list">
            <h2>Browse Reviews</h2>
            {reviews.length === 0 ? (
                <p>No reviews yet. Add one!</p>
            ) : (
                reviews.map(review => (
                    <ReviewItem
                        key={review.id}
                        review={review}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))
            )}
        </div>
    );
};

export default ReviewList;