import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import dayjs from 'dayjs';

@Injectable()
export class AppService {

    private readonly logger = new Logger(AppService.name);

    constructor(private readonly prisma: PrismaService) { }

    getHello(): string {
        return 'Hello World!';
    }

    async testUTC() {

        this.logger.debug(`[testUTC] ???? START ????`);

        let now = dayjs('2025-05-05');
        this.logger.debug(`now: ${now}`);
        // this.logger.debug(`now.format: ${now.format()}`);

        // this.logger.debug(`[testUTC] SET`);

        // const newDate = now.add(1, 'hour');
        // this.logger.debug(`newDate: ${newDate}`);
        // this.logger.debug(`newDate.format: ${newDate.format()}`);

        // const dataTable: { name: string; dateA: Date; dateB: Date }[] = [];
        // for (let index = 0; index < 2880; index++) {
        //     now = now.add(1, 'minute');
        //     // const dataNow = now.clone();
        //     // this.logger.debug(`[${index}]: ${now}`);
        //     dataTable.push({
        //         name: `index-${index}`,
        //         dateA: now.toDate(),
        //         dateB: now.toDate()
        //     });
        // }

        // await this.prisma.lab_test.createMany({
        //     data: dataTable
        // });

        const r = await this.prisma.lab_test.findMany({
            where: { dateB: now.toDate() },
            select: { dateA: true }
        })

        this.logger.debug(`toDate: ${now.date()}`);
        this.logger.debug(`row: ${r.length}`);

        this.logger.debug(r);

        this.logger.debug(`[testUTC] ???? END ????`);

        return { dev: "sunsetforyou", message: "test" };
    }
}
