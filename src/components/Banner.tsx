import styles from './banner.module.css'
import Image from 'next/image'

export default function Banner() {
    return (
        <div className={styles.banner}>
            <Image src="/picture.jpg" alt="cover" fill={true} objectFit='cover' />
            <div className={styles.overlay}>
                <h1>where every event finds its venue</h1>
                <h3>Need a place to host your next event?</h3>
            </div>
            
        </div>
    )
}