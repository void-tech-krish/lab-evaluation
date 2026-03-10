import React from 'react';
import styles from './ProfileCard.module.css';

const ProfileCard = ({ name, role, posts, followers, following }) => {
    // Extract initials for the avatar
    const initials = name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase();

    return (
        <div className={styles.card}>
            <div className={styles.profileHeader}>
                <div className={styles.avatar}>{initials}</div>
                <div className={styles.userInfo}>
                    <h3 className={styles.userName}>{name}</h3>
                    <p className={styles.userRole}>{role}</p>
                </div>
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{posts}</span>
                    <span className={styles.statLabel}>Posts</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{followers}</span>
                    <span className={styles.statLabel}>Followers</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{following}</span>
                    <span className={styles.statLabel}>Following</span>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
