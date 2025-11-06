import { Body, Controller, Post } from '@nestjs/common';
import { CuponesService } from './cupones.service';

@Controller('cupones')
export class CuponesController {
  constructor(private readonly cuponesService: CuponesService) {}

  @Post()
  crear(@Body() body: any) {
    return this.cuponesService.crearCupon({
      codigo: body.codigo,
      descripcion: body.descripcion,
      tipoDescuento: body.tipoDescuento,
      valorDescuento: body.valorDescuento,
      usosMaximos: body.usosMaximos,
      fechaInicio: new Date(body.fechaInicio),
      fechaFin: body.fechaFin ? new Date(body.fechaFin) : undefined,
    });
  }
}
