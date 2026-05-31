import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import type {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WsResponse,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  namespace: '/rooms',
  cors: {
    origin: '*',
  },
})
export class RoomsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  /**
   * Broadcast canvas point updates to all clients
   *
   * @param payload {
  "type": "stroke_points",
  "strokeId": "s1",
  "type": "append", //[can be append or undo]
  "points": [[1,1],[2,2],[3,3]]
}
   */
  @SubscribeMessage('board')
  handleBoardChange(@MessageBody() payload: string): WsResponse<string> {
    this.server.emit('board', payload);
    return {
      event: 'board',
      data: payload,
    };
  }
}
