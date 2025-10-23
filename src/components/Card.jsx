import React from 'react';

function Card(props) {

    const { name, link } = props;

    return (
        <div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src={link} alt={name} />
            <div className="elements__item-bottom">
                <h2 className="elements__title">{name}</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
        </div>
    );
}

export default Card;
