import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Collection } from '../../collections/entities/collection.entity';

@Entity('public_links')
export class PublicLink {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'collection_id' })
  collectionId: string;

  @Column({ name: 'short_id', length: 10, unique: true })
  shortId: string;

  @Column({ name: 'expires_at', nullable: true })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Collection, (collection) => collection.publicLinks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'collection_id' })
  collection: Collection;

  constructor(partial: Partial<PublicLink>) {
    Object.assign(this, partial);
  }
}