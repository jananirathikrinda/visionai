
import { Rnd } from "react-rnd";

function DraggableImage({ image, index, onUpdate, onDelete, onLoad }) {
  const rotateImage = () => {
    onUpdate(image.id, {
      rotation: ((image.rotation || 0) + 15) % 360
    });
  };

  return (
    <Rnd
      default={{
        x: image.x ?? 35 + (index % 3) * 210,
        y: image.y ?? 110 + Math.floor(index / 3) * 190,
        width: image.boxWidth || 190,
        height: image.boxHeight || 170
      }}
      bounds="parent"
      minWidth={100}
      minHeight={90}
      cancel=".image-controls"
      onDragStop={(e, d) => {
        onUpdate(image.id, {
          x: d.x,
          y: d.y
        });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdate(image.id, {
          boxWidth: ref.offsetWidth,
          boxHeight: ref.offsetHeight,
          x: position.x,
          y: position.y
        });
      }}
    >
      <div className="board-image freeform-board-image">
        <img
          src={image.url}
          alt={image.name}
          onLoad={(event) => onLoad(image.id, event)}
          style={{
            transform: `rotate(${image.rotation || 0}deg)`
          }}
        />

        <div className="image-controls">
          <span>0{index + 1}</span>

          <div className="freeform-actions">
            <button
              type="button"
              title="Rotate image"
              onClick={rotateImage}
            >
              ↻
            </button>

            <button
              type="button"
              title="Remove image"
              onClick={() => onDelete(image.id)}
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </Rnd>
  );
}

export default DraggableImage;
