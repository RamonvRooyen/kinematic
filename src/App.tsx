import './App.css'
import {Button, Card, Container, Grid, Slider, Stack, Typography} from "@mui/material"
import {useCallback, useEffect, useMemo, useState} from "react";
import type {LinkageType} from "./types/link.ts";
import {drawAxis} from "./util/drawAxis.ts";

function degToRad(degrees: number) {
    return ((degrees ) * Math.PI) / 180;
}

function App() {

    const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement|null>()

    const ctx = useMemo(()=>canvasRef?.getContext("2d"), [canvasRef])

    const [links, setLinks] = useState<LinkageType[]>([])

    const handleAddLink = () => {
        setLinks(l=>[...l, {
            angle: 13,
            length: 100
        }])
    }

    const render = useCallback(() => {
        if (!ctx||!canvasRef) return

        ctx.reset()
        drawAxis(ctx)

        let lastX = canvasRef.width/2, lastY =canvasRef.height/2, lastAngle = 0
        for (const link of links){
            ctx.beginPath()
            ctx.moveTo(lastX, lastY)
            const angleRad = degToRad(link.angle + lastAngle)
            const horizontal = Math.cos(angleRad)
            const vertical = Math.sin(angleRad)

            const targetX = lastX + (horizontal * link.length)
            const targetY = lastY + (vertical * link.length)
            lastAngle += link.angle
            ctx.lineTo(targetX, targetY)

            ctx.stroke()
            ctx.fillText(`${targetX.toFixed(0)} ${targetY.toFixed(0)}`, targetX, targetY)
            lastX = targetX
            lastY = targetY
        }


    }, [canvasRef, ctx, links])

    useEffect(() => {
        render()
    }, [render, links]);

    return (
        <Container>
            <Grid container spacing={2}>
                <Grid size={4}>
                    <Button onClick={handleAddLink}>Add Link</Button>
                    <Stack spacing={2}>
                        {links.map((link, index) => <Card sx={{px:1}}>
                            <Typography variant="h6">link {index} &deg;{link.angle} l{link.length}</Typography>
                            <Slider min={0} max={360} value={link.angle} size="small" onChange={(_, value)=>{
                                link.angle = value
                                setLinks([...links])
                                //setLinks([...links.map(it=>({...it, angle: value}))])
                            }}/>
                        </Card>)}
                    </Stack>

                </Grid>
                <Grid size={8}>
                    <canvas ref={(cv) => {
                        setCanvasRef(cv)
                    }} id="canvas" width={800} height={800}/>
                </Grid>
            </Grid>
        </Container>

    )
}

export default App
