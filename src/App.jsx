import './App.css'; // This path must be correct

const headers = document.querySelectorAll('.header')
headers.forEach(item => {
    let isDragging = false;
    let initialX, initialY;
    let offsetX, offsetY;
    item.addEventListener('mousedown', (e) => {
        isDragging = true;
        initialX = e.clientX;
        initialY = e.clientY;
        offsetX = e.clientX - item.getBoundingClientRect().left;
        offsetY = e.clientY - item.getBoundingClientRect().top;
    });
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const newX = e.clientX - offsetX;
        const newY = e.clientY - offsetY;
        item.style.left = `${newX}px`;
        item.style.top = `${newY}px`;
    });
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});

function AboutMe() {
	const window1 = [
        {
            title: 'Draggable',


        }
    ]

    return (
		<div className="window">
            <div className={'header'}>{window1[0].title}</div>
            <div>How content</div>
        </div>
	);
}
export default AboutMe;