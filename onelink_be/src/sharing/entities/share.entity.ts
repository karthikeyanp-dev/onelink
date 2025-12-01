import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Collection } from '../../collections/entities/collection.entity';
import { User } from '../../users/entities/user.entity';

export enum SharePermission {
  VIEW = 'view',
  EDIT = 'edit',
}

@Entity('shares')
export class Share {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'collection_id' })
  collectionId: string;

  @Column({ name: 'shared_by' })
  sharedBy: string;

  @Column({ name: 'shared_with' })
  sharedWith: string;

  @Column({
    type: 'enum',
    enum: SharePermission,
    default: SharePermission.VIEW,
  })
  permission: SharePermission;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Collection, (collection) => collection.shares, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'collection_id' })
  collection: Collection;

  @ManyToOne(() => User, (user) => user.sharesGiven, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shared_by' })
  sharedByUser: User;

  @ManyToOne(() => User, (user) => user.sharesReceived, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shared_with' })
  sharedWithUser: User;

  constructor(partial: Partial<Share>) {
    Object.assign(this, partial);
  }
}