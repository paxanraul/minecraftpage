import styles from "./TitleAnimals.module.css";

/** Decorative, asset-free mobs for the title-screen panorama. */
export function TitleAnimals() {
  return (
    <div className={styles.animals} aria-hidden="true">
      <div className={`${styles.animal} ${styles.pig}`}>
        <div className={styles.pigModel}>
          <span className={styles.groundShadow} />
          <span className={styles.pigBody} />
          <span className={`${styles.pigLeg} ${styles.pigLegFront}`} />
          <span className={`${styles.pigLeg} ${styles.pigLegBack}`} />
          <span className={styles.pigHead}>
            <span className={`${styles.pigEar} ${styles.pigEarLeft}`} />
            <span className={`${styles.pigEar} ${styles.pigEarRight}`} />
            <span className={`${styles.pigEye} ${styles.pigEyeLeft}`} />
            <span className={`${styles.pigEye} ${styles.pigEyeRight}`} />
            <span className={`${styles.pigCheek} ${styles.cheekLeft}`} />
            <span className={`${styles.pigCheek} ${styles.cheekRight}`} />
            <span className={styles.pigSnout}>
              <span />
              <span />
            </span>
          </span>
          <span className={styles.pigTail} />
          <span className={styles.petHeart}>♥</span>
        </div>
      </div>

      <div className={`${styles.animal} ${styles.bee}`}>
        <div className={styles.beeModel}>
          <span className={`${styles.beeWing} ${styles.beeWingLeft}`} />
          <span className={`${styles.beeWing} ${styles.beeWingRight}`} />
          <span className={styles.beeBody}>
            <span className={`${styles.beeEye} ${styles.beeEyeLeft}`} />
            <span className={`${styles.beeEye} ${styles.beeEyeRight}`} />
            <span className={`${styles.beeCheek} ${styles.cheekLeft}`} />
            <span className={`${styles.beeCheek} ${styles.cheekRight}`} />
            <span className={styles.beeSmile} />
          </span>
          <span className={styles.beeStinger} />
          <span className={`${styles.beeSpark} ${styles.beeSparkOne}`} />
          <span className={`${styles.beeSpark} ${styles.beeSparkTwo}`} />
          <span className={styles.petHeart}>♥</span>
        </div>
      </div>

      <div className={`${styles.animal} ${styles.fox}`}>
        <div className={styles.foxModel}>
          <span className={styles.groundShadow} />
          <span className={styles.foxBody} />
          <span className={`${styles.foxLeg} ${styles.foxLegFront}`} />
          <span className={`${styles.foxLeg} ${styles.foxLegBack}`} />
          <span className={styles.foxTail}>
            <span />
          </span>
          <span className={styles.foxHead}>
            <span className={`${styles.foxEar} ${styles.foxEarLeft}`} />
            <span className={`${styles.foxEar} ${styles.foxEarRight}`} />
            <span className={`${styles.foxEye} ${styles.foxEyeLeft}`} />
            <span className={`${styles.foxEye} ${styles.foxEyeRight}`} />
            <span className={`${styles.foxCheek} ${styles.cheekLeft}`} />
            <span className={`${styles.foxCheek} ${styles.cheekRight}`} />
            <span className={styles.foxMuzzle}>
              <span />
            </span>
          </span>
          <span className={styles.petHeart}>♥</span>
        </div>
      </div>

      <div className={`${styles.animal} ${styles.sheep}`}>
        <div className={styles.sheepModel}>
          <span className={styles.groundShadow} />
          <span className={styles.sheepBody} />
          <span className={`${styles.sheepLeg} ${styles.sheepLegFront}`} />
          <span className={`${styles.sheepLeg} ${styles.sheepLegBack}`} />
          <span className={styles.sheepHead}>
            <span className={`${styles.sheepEar} ${styles.sheepEarLeft}`} />
            <span className={`${styles.sheepEar} ${styles.sheepEarRight}`} />
            <span className={`${styles.sheepEye} ${styles.sheepEyeLeft}`} />
            <span className={`${styles.sheepEye} ${styles.sheepEyeRight}`} />
            <span className={`${styles.sheepCheek} ${styles.cheekLeft}`} />
            <span className={`${styles.sheepCheek} ${styles.cheekRight}`} />
            <span className={styles.sheepMuzzle} />
          </span>
          <span className={styles.petHeart}>♥</span>
        </div>
      </div>
    </div>
  );
}
