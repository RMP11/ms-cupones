import { Body, Controller, Post } from '@nestjs/common';
import { CuponesService } from './cupones.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('cupones - evento')
export class MsCuponesController {
  constructor(private readonly cuponesService: CuponesService) {}

  @MessagePattern('cupon.crear')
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
