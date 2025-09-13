import React, { useState } from 'react';
import ReviewList from './components/ReviewList';
import ReviewForm from './components/ReviewForm';
import Search from './components/Search'; // 1. Import the new component
import './App.css';

function App() {
    const [reviews, setReviews] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentReview, setCurrentReview] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSaveReview = (reviewData) => {
        if (currentReview) {
            setReviews(reviews.map(r => r.id === reviewData.id ? reviewData : r));
        } else {
            setReviews([reviewData, ...reviews]);
        }
    };

    const handleDeleteReview = (reviewId) => {
        setReviews(reviews.filter(review => review.id !== reviewId));
    };

    const handleOpenModalForEdit = (review) => {
        setCurrentReview(review);
        setIsModalOpen(true);
    };

    const handleOpenModalForAdd = () => {
        setCurrentReview(null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const filteredReviews = reviews.filter(review =>
        review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Welcome to Rateit</h1>
                <button onClick={handleOpenModalForAdd} className="btn-primary">
                    Add Your Review
                </button>
            </header>

            <Search
                searchQuery={searchQuery}
                onSearchChange={(e) => setSearchQuery(e.target.value)}
            />

            {isModalOpen && (
                <ReviewForm
                    onSave={handleSaveReview}
                    onCloseModal={handleCloseModal}
                    reviewToEdit={currentReview}
                />
            )}

            <ReviewList
                reviews={filteredReviews}
                onEdit={handleOpenModalForEdit}
                onDelete={handleDeleteReview}
            />
        </div>
    );
}

export default App;