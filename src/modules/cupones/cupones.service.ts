import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CuponesService {
  constructor(private prisma: PrismaService) {}

  async crearCupon(data: {
    codigo: string;
    descripcion?: string;
    tipoDescuento: 'PORCENTAJE' | 'FIJO';
    valorDescuento: number;
    usosMaximos?: number;
    fechaInicio: Date;
    fechaFin?: Date;
  }) {
    // Validar si el código ya existe
    const existe = await this.prisma.cupon.findUnique({
      where: { codigo: data.codigo },
    });

    if (existe) {
      throw new BadRequestException('El código ya existe.');
    }

    return this.prisma.cupon.create({
      data: {
        codigo: data.codigo,
        descripcion: data.descripcion,
        tipoDescuento: data.tipoDescuento,
        valorDescuento: data.valorDescuento,
        usosMaximos: data.usosMaximos ?? null,
        fechaInicio: data.fechaInicio,
        fechaFin: data.fechaFin ?? null,
      },
    });
  }
}
