import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Collection } from '../../collections/entities/collection.entity';

export enum LinkPrivacyOverride {
  SHOW = 'show',
  HIDE = 'hide',
}

@Entity('links')
export class Link {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'collection_id' })
  collectionId: string;

  @Column({ type: 'text' })
  url: string;

  @Column({ length: 500 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 255, nullable: true })
  favicon: string;

  @Column({ name: 'preview_image', length: 255, nullable: true })
  previewImage: string;

  @Column({ length: 255, nullable: true })
  domain: string;

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({
    name: 'privacy_override',
    type: 'enum',
    enum: LinkPrivacyOverride,
    nullable: true,
  })
  privacyOverride: LinkPrivacyOverride;

  @Column({ type: 'integer', default: 0 })
  position: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Collection, (collection) => collection.links, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'collection_id' })
  collection: Collection;

  constructor(partial: Partial<Link>) {
    Object.assign(this, partial);
  }
}