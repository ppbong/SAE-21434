/**
 * 网络安全保障等级矩阵（Cybersecurity Assurance Level Matrix）
 */
const cybersecurityAssuranceLevelMatrix = [
    { impactRating: "Severe", attackVector: "Physical", level: "CAL2" },
    { impactRating: "Severe", attackVector: "Local", level: "CAL3" },
    { impactRating: "Severe", attackVector: "Adjacent", level: "CAL4" },
    { impactRating: "Severe", attackVector: "Network", level: "CAL4" },
    { impactRating: "Major", attackVector: "Physical", level: "CAL1" },
    { impactRating: "Major", attackVector: "Local", level: "CAL2" },
    { impactRating: "Major", attackVector: "Adjacent", level: "CAL3" },
    { impactRating: "Major", attackVector: "Network", level: "CAL4" },
    { impactRating: "Moderate", attackVector: "Physical", level: "CAL1" },
    { impactRating: "Moderate", attackVector: "Local", level: "CAL1" },
    { impactRating: "Moderate", attackVector: "Adjacent", level: "CAL2" },
    { impactRating: "Moderate", attackVector: "Network", level: "CAL3" },
    { impactRating: "Negligible", attackVector: "Physical", level: "CAL0" },
    { impactRating: "Negligible", attackVector: "Local", level: "CAL0" },
    { impactRating: "Negligible", attackVector: "Adjacent", level: "CAL0" },
    { impactRating: "Negligible", attackVector: "Network", level: "CAL0" },
];
/**
 * 获取网络安全保障等级矩阵
 *
 * @returns 网络安全保障等级矩阵
 */
export const getCybersecurityAssuranceLevelMatrix = () => {
    return cybersecurityAssuranceLevelMatrix;
};
/**
 * 获取网络安全保障等级
 *
 * @param impactRating - 影响等级
 * @param attackVector - 攻击向量
 * @returns 网络安全保障等级
 */
export const getCybersecurityAssuranceLevel = (impactRating, attackVector) => {
    const cell = cybersecurityAssuranceLevelMatrix.find((cell) => cell.impactRating === impactRating && cell.attackVector === attackVector);
    return cell?.level || "CAL0";
};
