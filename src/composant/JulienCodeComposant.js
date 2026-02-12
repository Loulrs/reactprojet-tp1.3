import React, { useState } from 'react';

const JulienCodeComposant = ({ couleur }) => {
    const [color, setColor] = useState(couleur);

    const changeColorRandom = () => {
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        setColor(randomColor);
    };

    return (
        <div>
            <h1 
                onMouseEnter={changeColorRandom} 
                style={{ color: color, cursor: 'pointer' }}
            >
                Survolez-moi pour changer ma couleur !
            </h1>
            <p>Code couleur actuel : {color}</p>
        </div>
    );
};

export default JulienCodeComposant;