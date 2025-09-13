import React, { useState, useEffect } from 'react';

const ReviewForm = ({ onSave, onCloseModal, reviewToEdit }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [rating, setRating] = useState('5');

    useEffect(() => {
        if (reviewToEdit) {
            setTitle(reviewToEdit.title);
            setDescription(reviewToEdit.description);
            setRating(String(reviewToEdit.rating));
        }
    }, [reviewToEdit]);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!title.trim() || !description.trim()) {
            alert('Please fill in all fields.');
            return;
        }

        onSave({
            id: reviewToEdit ? reviewToEdit.id : Date.now(),
            title,
            description,
            rating: Number(rating),
        });

        onCloseModal();
    };

    return (
        <div className="modal-overlay" onClick={onCloseModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>{reviewToEdit ? 'Edit Review' : 'Add a New Review'}</h2>
                <form onSubmit={handleSubmit} className="review-form">
                    <div className="form-group">
                        <label>Title: </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Description: </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Rating: </label>
                        <select value={rating} onChange={(e) => setRating(e.target.value)}>
                            <option value="1">1 Star</option>
                            <option value="2">2 Stars</option>
                            <option value="3">3 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="5">5 Stars</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-primary">
                        {reviewToEdit ? 'Save Changes' : 'Submit Review'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReviewForm;