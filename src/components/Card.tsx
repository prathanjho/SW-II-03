import styles from './card.module.css';
import Image from 'next/image';

export default function card(){
    return(
        <div className={styles.card}>
            <div className={styles.cardimg}>
                <Image src="/card.jpg" alt="event" fill={true} objectFit='cover' />
            </div>
            <div className={styles.cardtext}>
                <h3>Hotel Event</h3>
                <h4>Want to host your next event?</h4>
            </div>
        </div>
        
    )
}