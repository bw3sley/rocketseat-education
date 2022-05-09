import { useState } from "react";

import { ThumbsUp, Trash } from "phosphor-react";

import { Avatar } from "./avatar";

import styles from "./comment.module.css";

interface CommentProps {
    content: string,
    onDeleteComment: (comment: string) => void
}

export function Comment({ content, onDeleteComment }: CommentProps) {
    const [likeCount, setLikeCount] = useState(0);

    function handleDeleteComment() {
        onDeleteComment(content);
    }

    function handleLikeComment() {
        setLikeCount(state => state + 1);
    }

    return (
        <div className={styles.comment}>
            <Avatar src="https://github.com/bw3sley-dev.png" hasBorder={false} />
        
            <div className={styles.commentBox}>
                <div className={styles.commentContent}>
                    <header>
                        <div className={styles.authorAndTime}>
                            <strong>Diego Fernandes</strong>

                            <time dateTime="2022-05-11 08:13:00" title="11 de Maio às 08:13h">Cerca de 1h atrás</time>
                        </div>

                        <button type="button" title="Deletar comentário" onClick={handleDeleteComment}>
                            <Trash size={24} />
                        </button>
                    </header>

                    <p>{content}</p>
                </div>

                <footer>
                    <button type="button" onClick={handleLikeComment}>
                        <ThumbsUp />
                        Aplaudir <span>{likeCount}</span>
                    </button>
                </footer>
            </div>
        </div>
    )
}