import React from 'react';

function ImagePopup(props) {

    const { card, onClose } = props;

    return <div className={`popup popup_type_image ${card ? 'popup_open' : ''}`}>
        <div className="popup__image-content">
            <button type="button" className="popup__close-button popup__close-button_image_close" onClick={onClose}></button>
            <img className="popup__image-image" src={card?.link || "#"} alt={card?.name || ""} />
            <p className="popup__image-text">{card?.name || ""}</p>
        </div>
    </div>
}

export default ImagePopup;