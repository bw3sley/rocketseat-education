import { PencilLine } from "phosphor-react";

import { Avatar } from "./avatar";

import styles from "./sidebar.module.css";

export function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <img 
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=40&w=500&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className={styles.cover}
                alt="" 
            />
            
            <div className={styles.profile}>
                <Avatar src="https://github.com/bw3sley-dev.png" />

                <strong>Wesley Júnior</strong>
                <span>Web Developer</span>
            </div>

            <footer>
                <a href="#">
                    <PencilLine size={20} />
                    Editar seu perfil
                </a>
            </footer>
        </aside>
    )
}