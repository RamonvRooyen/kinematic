
export const drawAxis = (context: CanvasRenderingContext2D) => {

    const middleX = context.canvas.width/2
    const middleY = context.canvas.height/2

    const oldStroke = context.strokeStyle
    context.strokeStyle = "lightgray"
    context.beginPath()
    context.moveTo(middleX, 0)
    context.lineTo(middleX, context.canvas.height)
    context.stroke()
    context.beginPath()
    context.moveTo(0, middleY)
    context.lineTo(context.canvas.width,middleY)
    context.stroke()
    context.strokeStyle = oldStroke

}