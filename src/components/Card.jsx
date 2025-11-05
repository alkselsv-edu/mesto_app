import React from 'react';

function Card(props) {

    const { card, onCardLike, onCardDelete, onCardClick } = props;

    const handleLikeClick = () => {
        onCardLike(card);
    }

    const handleDeleteClick = () => {
        onCardDelete(card);
    }

    const handleCardClick = () => {
        onCardClick(card);
    }

    return (
        <div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить" onClick={handleDeleteClick}></button>
            <img className="elements__image" src={card.link} alt={card.name} onClick={handleCardClick} />
            <div className="elements__item-bottom">
                <h2 className="elements__title">{card.name}</h2>
                <button type="button" className={`elements__heart ${card.isLiked ? "elements__heart_active" : ""}`} aria-label="нравится" onClick={handleLikeClick}></button>
            </div>
        </div>
    );
}

export default Card;
