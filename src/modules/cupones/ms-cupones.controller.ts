import { Body, Controller, Post, Logger } from '@nestjs/common';
import { CuponesService } from './cupones.service';
import { MessagePattern, Payload, Ctx, KafkaContext, EventPattern } from '@nestjs/microservices';

@Controller()
export class MsCuponesController {
  private readonly logger = new Logger(MsCuponesController.name)

  constructor(private readonly cuponesService: CuponesService) {}

  @MessagePattern("cupon.crear")
  async crear(@Payload() body: any) {    
    const respuesta = await this.cuponesService.crearCupon({
      codigo: body.codigo,
      descripcion: body.descripcion,
      tipoDescuento: body.tipoDescuento,
      valorDescuento: body.valorDescuento,
      usosMaximos: body.usosMaximos,
      fechaInicio: new Date(body.fechaInicio),
      fechaFin: body.fechaFin ? new Date(body.fechaFin) : undefined,
    });

    return respuesta
  }
}
