import React from 'react';
import { CurrentUserContext } from '../contexts/CurrentUserContext';
import { useContext } from 'react';
import Card from './Card';

function Main(props) {

    const { onEditProfile, onAddPlace } = props;
    const currentUser = useContext(CurrentUserContext);

    return (
        <main className="main">

            <section className="profile">
                <div className="profile__info">
                    <img className="profile__image" src={currentUser.avatar} alt="фото аватара" />
                    <div className="profile__name">
                        <div className="profile__name-family">
                            <h1 className="profile__full-name">{currentUser.name}</h1>
                            <button type="button" className="profile__edit-button" aria-label="редактировать" onClick={onEditProfile}></button>
                        </div>
                        <p className="profile__profession">{currentUser.job}</p>
                    </div>
                </div>
                <button type="button" className="profile__add-button" aria-label="добавить профиль" onClick={onAddPlace}></button>
            </section>

            <section className="elements">
                <Card />
            </section>

        </main>
    );
}

export default Main;
