import React from 'react';
import { useState } from 'react';
import Main from './Main';
import Footer from './Footer';
import Header from './Header';
import EditProfilePopup from './EditProfilePopup';
import AddPlacePopup from './AddPlacePopup';
import avatar from "../image/Avatar.png"
import { CurrentUserContext } from '../contexts/CurrentUserContext';
import ImagePopup from './ImagePopup';

function App() {

    const user = {
        avatar: avatar,
        name: "Жак-Ив Кусто",
        job: "Исследователь океана",
    };

    const data = [
        {
            id: 1,
            name: "Архыз",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/arkhyz.jpg",
            isLiked: true,
        },
        {
            id: 2,
            name: "Челябинская область",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/chelyabinsk-oblast.jpg",
            isLiked: false,
        },
        {
            id: 3,
            name: "Иваново",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/ivanovo.jpg",
            isLiked: false,
        },
        {
            id: 4,
            name: "Камчатка",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kamchatka.jpg",
            isLiked: false,
        },
        {
            id: 5,
            name: "Холмогорский район",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kholmogorsky-rayon.jpg",
            isLiked: false,
        },
        {
            id: 6,
            name: "Байкал",
            link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/baikal.jpg",
            isLiked: false,
        },
    ];

    const [isEditProfilePopupOpen, setIsEditProfilePopupOpen] = useState(false);
    const [isAddPlacePopupOpen, setIsAddPlacePopupOpen] = useState(false);

    const [currentUser, setCurrentUser] = useState(user);
    const [cards, setCards] = useState(data);

    const [selectedCard, setSelectedCard] = useState(null);

    function handleEditProfileClick() {
        setIsEditProfilePopupOpen(true);
    }

    function handleAddPlaceClick() {
        setIsAddPlacePopupOpen(true);
    }

    function closeAllPopups() {
        setIsEditProfilePopupOpen(false);
        setIsAddPlacePopupOpen(false);
    }

    function handleUpdateUser(newUser) {
        setCurrentUser({ ...currentUser, ...newUser });
    }
    function handleCardLike(card) {
        card.isLiked = !card.isLiked;
        const newCards = cards.map((item) => {
            if (item.id === card.id) {
                return card;
            }
            return item;
        });
        setCards(newCards);
    }

    function handleCardDelete(card) {
        const newCards = cards.filter((item) => {
            return item.id !== card.id;
        });
        setCards(newCards);
    }

    function handleAddPlace(card) {
        const maxId = Math.max(...cards.map((item) => item.id));
        const newId = maxId + 1;
        card.id = newId;
        const newCards = [card, ...cards];
        setCards(newCards);
    }

    function handleCardClick(card) {
        setSelectedCard(card);
    }

    return (
        <CurrentUserContext.Provider value={currentUser}>
            <EditProfilePopup isOpen={isEditProfilePopupOpen} onClose={closeAllPopups} onSubmit={handleUpdateUser} />
            <AddPlacePopup isOpen={isAddPlacePopupOpen} onClose={closeAllPopups} onSubmit={handleAddPlace} />
            <ImagePopup card={selectedCard} onClose={closeAllPopups} />
            <Header />
            <Main onEditProfile={handleEditProfileClick} onAddPlace={handleAddPlaceClick} cards={cards} onCardLike={handleCardLike} onCardDelete={handleCardDelete} onCardClick={handleCardClick} />
            <Footer />
        </CurrentUserContext.Provider>
    );
}

export default App;
