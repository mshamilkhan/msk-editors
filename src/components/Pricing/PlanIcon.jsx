/** Small round bullet with a square in the middle, used in the pricing cards. */
const PlanIcon = ({ circleSize = 15, circleColor = "#000", squareColor = "#fff" }) => {
  const squareSize = circleSize / 5;

  const circleStyle = {
    width: `${circleSize}px`,
    height: `${circleSize}px`,
    backgroundColor: circleColor,
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0",
    borderRadius: "100%",
    marginRight: "10px",
    marginTop: "5px",
  };

  const squareStyle = {
    width: `${squareSize}px`,
    height: `${squareSize}px`,
    backgroundColor: squareColor,
    borderRadius: "20%",
  };

  return (
    <div className="icon-circle" style={circleStyle}>
      <div className="icon-square" style={squareStyle} />
    </div>
  );
};

export default PlanIcon;
