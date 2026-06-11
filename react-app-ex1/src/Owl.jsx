import React from 'react';

const owl = {
    src: 'https://images.twinkl.co.uk/tw1n/image/private/t_630/u/ux/owl-eyes_ver_1.jpg',
    title: 'Owl'
};

function Owl(){
    return (
        <div>
            <h1>{owl.title}</h1>
            <img 
                src={owl.src}
                alt={owl.title}/>
        </div>
    );
}

export default Owl;