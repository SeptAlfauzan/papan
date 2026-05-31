import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BoardsModule } from './modules/boards/boards.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [UsersModule, BoardsModule, RoomsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
