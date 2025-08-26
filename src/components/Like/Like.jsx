import React, { useState } from "react";
import likeImg from '../../assets/like1.png'
import unlikedImg from '../../assets/like2.png'

function Like() {
  const [like, setLike] = useState(false);
  const [numeroLikes, setNumeroLikes] = useState(50);

  const darLike = () => {
    if (like) {
      setNumeroLikes(numeroLikes - 1)
      setLike(false)
    } else {
      setNumeroLikes(numeroLikes + 1)
      setLike(true)
    }
  };

  return (
    <>
      <button className="like-btn" onClick={darLike}>
        <img src={like ? likeImg : unlikedImg} alt="" />
        <p>{numeroLikes}</p>
      </button>
    </>
  );
}

export default Like;
