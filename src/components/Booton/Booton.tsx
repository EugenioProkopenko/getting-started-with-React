interface ClickCounterProps {
  value: number;
  onUpdate: () => void;
}

function ClickCounter({ value, onUpdate }: ClickCounterProps) {
  //   const [clicks, setClicks] = useState(0);
  //   const handleClicks = () => {
  //     setClicks(clicks + 1);
  //   };
  return <button onClick={onUpdate}>Clicks!!!!: {value}</button>;
}
export default ClickCounter;
