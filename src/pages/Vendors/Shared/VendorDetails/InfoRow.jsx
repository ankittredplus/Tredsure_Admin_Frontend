const InfoRow = ({ label, value, isLink }) => {
  return (
    <div className="info-row" style ={{justifyContent:"flex-start"}}>
      <span className="label">{label}</span>
      <span className={isLink ? "value link" : "value"}>
        {value}
      </span>
    </div>
  );
};

export default InfoRow;