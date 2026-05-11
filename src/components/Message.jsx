function Message({ text }) {
  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '12px',
        marginBottom: '10px',
        borderRadius: '10px',
        color: '#670626',
        fontWeight: 'bold'
      }}
    >
      {text}
    </div>
  );
}

export default Message;