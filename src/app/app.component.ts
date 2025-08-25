import { AfterViewInit, Component, effect, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NGXLogger } from 'ngx-logger';
import { Canvas, FabricText, Rect } from 'fabric'

@Component({
	standalone: true,
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
	
    title = 'fraction';

	canvas?: Canvas;

	@ViewChild('fractalCanvasContainer')
	fractalCanvasContainer!: ElementRef;

	@ViewChild('fractal_canvas')
	fractalCanvas!: ElementRef;

	constructor(private log: NGXLogger
	) {
	}

	ngOnInit() {
		this.log.debug(`[FractalComponent] ngOnInit`)
	}

	ngAfterViewInit() {
		this.log.debug(`[FractalComponent] ngAfterViewInit`)
		
		const width = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientWidth;
		const height = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientHeight;

		console.log(`[FractalComponent] fractalCanvas ${JSON.stringify(this.fractalCanvas)}`)
		
		this.canvas = new Canvas(this.fractalCanvas.nativeElement, {
			width: width,
			height: height,
			backgroundColor: 'yellow',
			selection: false,
			preserveObjectStacking: true,
			isDrawingMode: true,
		});
		const text = new FabricText('Fabric.JS', {
			left: 0,
			top: 0,
		  cornerStrokeColor: 'blue',
		  cornerColor: 'lightblue',
		  cornerStyle: 'circle',
		  padding: 10,
		  transparentCorners: false,
		  cornerDashArray: [2, 2],
		  borderColor: 'orange',
		  borderDashArray: [3, 1, 3],
		  borderScaleFactor: 2,
		});
		
		const text1 = new FabricText('Hello Fabric', {
		  left: 50,
		  top: 30,
		  fontSize: 24,
		  fill: '#336699'
		});
		this.canvas.add(text1);
		
		this.canvas.add(text);
		this.canvas.centerObject(text);
		this.canvas.setActiveObject(text);
		
		console.log(`[FractalComponent] ${JSON.stringify(this.canvas)}`)			
	}

	
}
